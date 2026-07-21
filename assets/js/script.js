const WHATSAPP_NUMBER = "5577123456789";

const quoteForm = document.querySelector("#quote-form");

const fields = {
    name: document.querySelector("#name"),
    phone: document.querySelector("#phone"),
    device: document.querySelector("#device"),
    service: document.querySelector("#service"),
    problem: document.querySelector("#problem"),
};

function setFieldError(fieldName, message) {
    const field = fields[fieldName];
    const wrapper = field.closest(".form-field");
    const error = document.querySelector(`[data-error-for="${fieldName}"]`);

    wrapper.classList.toggle("has-error", Boolean(message));
    error.textContent = message;
}

function validateForm() {
    let isValid = true;

    const requiredFields = {
        name: "Informe seu nome.",
        phone: "Informe um telefone para contato.",
        device: "Selecione o tipo de aparelho.",
        problem: "Descreva o problema do aparelho.",
    };

    Object.entries(requiredFields).forEach(([fieldName, message]) => {
        const value = fields[fieldName].value.trim();

        if (!value) {
            setFieldError(fieldName, message);
            isValid = false;
            return;
        }

        setFieldError(fieldName, "");
    });

    return isValid;
}

function buildMessage() {
    const selectedService = fields.service.value || "Não sei informar";

    return [
        "Olá! Gostaria de solicitar um orçamento.",
        "",
        `Nome: ${fields.name.value.trim()}`,
        `Telefone: ${fields.phone.value.trim()}`,
        `Aparelho: ${fields.device.value}`,
        `Serviço desejado: ${selectedService}`,
        `Descrição do problema: ${fields.problem.value.trim()}`,
    ].join("\n");
}

function openWhatsApp(message) {
    const encodedMessage = encodeURIComponent(message);
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;

    window.open(url, "_blank", "noopener,noreferrer");
}

quoteForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!validateForm()) {
        return;
    }

    openWhatsApp(buildMessage());
});

Object.keys(fields).forEach((fieldName) => {
    fields[fieldName].addEventListener("input", () => {
        if (fields[fieldName].value.trim()) {
            setFieldError(fieldName, "");
        }
    });
});
