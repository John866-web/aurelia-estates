document.addEventListener("DOMContentLoaded", () => {
    const homePrice = document.getElementById("homePrice");
    const downPayment = document.getElementById("downPayment");
    const interestRate = document.getElementById("interestRate");
    const loanTenure = document.getElementById("loanTenure");
    const calculateBtn = document.getElementById("calculateMortgage");
    const monthlyPayment = document.getElementById("monthlyPayment");
    const loanSummary = document.getElementById("loanSummary");

    function formatRupees(amount) {
        return "₹" + Math.round(amount).toLocaleString("en-IN");
    }

    function calculateEMI() {
        const price = parseFloat(homePrice.value) || 0;
        const down = parseFloat(downPayment.value) || 0;
        const annualRate = parseFloat(interestRate.value) || 0;
        const years = parseFloat(loanTenure.value) || 0;

        const loanAmount = price - down;
        const months = years * 12;
        const monthlyRate = annualRate / 12 / 100;

        if (loanAmount <= 0 || months <= 0) {
            monthlyPayment.textContent = "₹0";
            loanSummary.textContent = "Please enter valid values.";
            return;
        }

        let emi;

        if (monthlyRate === 0) {
            emi = loanAmount / months;
        } else {
            emi = loanAmount * monthlyRate * Math.pow(1 + monthlyRate, months) /
                  (Math.pow(1 + monthlyRate, months) - 1);
        }

        monthlyPayment.textContent = formatRupees(emi);
        loanSummary.textContent =
            "Loan amount " + formatRupees(loanAmount) +
            " for " + years + " years at " + annualRate + "% interest.";
    }

    calculateBtn.addEventListener("click", calculateEMI);

    [homePrice, downPayment, interestRate, loanTenure].forEach((input) => {
        input.addEventListener("input", calculateEMI);
        input.addEventListener("change", calculateEMI);
    });

    calculateEMI();
});