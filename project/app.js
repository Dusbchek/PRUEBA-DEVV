$(document).ready(function() {
    loadCandidates();

    $('#candidateForm').on('submit', function(e) {
        e.preventDefault();

        const nombreCompleto = $('#nombre_completo').val().trim();
        const edad = parseInt($('#edad').val());
        const sexo = $('input[name="sexo"]:checked').val();
        const fechaNacimiento = $('#fecha_nacimiento').val();
        const correo = $('#correo').val().trim();

        if (!nombreCompleto || !edad || !sexo || !fechaNacimiento || !correo) {
            showAlert('error', 'Error', 'Todos los campos son obligatorios');
            return;
        }

        if (edad < 18 || edad > 59) {
            showAlert('error', 'Error', 'La edad debe estar entre 18 y 59 años');
            return;
        }

        const birthDate = new Date(fechaNacimiento);
        const today = new Date();
        let calculatedAge = today.getFullYear() - birthDate.getFullYear();
        const monthDiff = today.getMonth() - birthDate.getMonth();

        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
            calculatedAge--;
        }

        if (calculatedAge < 18 || calculatedAge > 59) {
            showAlert('error', 'Error', 'La fecha de nacimiento no corresponde con una edad válida (18-59 años)');
            return;
        }

        const formData = {
            nombre_completo: nombreCompleto,
            edad: edad,
            sexo: sexo,
            fecha_nacimiento: fechaNacimiento,
            correo: correo
        };

        $.ajax({
            url: 'guardar_datos.php',
            type: 'POST',
            contentType: 'application/json',
            data: JSON.stringify(formData),
            dataType: 'json',
            success: function(response) {
                if (response.success) {
                    showAlert('success', 'Éxito', response.message);
                    $('#candidateForm')[0].reset();
                    loadCandidates();
                } else {
                    showAlert('error', 'Error', response.message);
                }
            },
            error: function(xhr, status, error) {
                showAlert('error', 'Error', 'Hubo un problema al enviar los datos. Por favor intente nuevamente.');
                console.error('Error:', error);
            }
        });
    });

    $('#fecha_nacimiento').on('change', function() {
        const fechaNacimiento = $(this).val();
        if (fechaNacimiento) {
            const birthDate = new Date(fechaNacimiento);
            const today = new Date();
            let age = today.getFullYear() - birthDate.getFullYear();
            const monthDiff = today.getMonth() - birthDate.getMonth();

            if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
                age--;
            }

            $('#edad').val(age);
        }
    });
});

function loadCandidates() {
    $.ajax({
        url: 'obtener_datos.php',
        type: 'GET',
        dataType: 'json',
        success: function(response) {
            if (response.success && response.data) {
                displayCandidates(response.data);
            } else {
                $('#candidatesTable').html('<tr><td colspan="2" class="text-center">No hay registros disponibles</td></tr>');
            }
        },
        error: function(xhr, status, error) {
            $('#candidatesTable').html('<tr><td colspan="2" class="text-center text-danger">Error al cargar los datos</td></tr>');
            console.error('Error:', error);
        }
    });
}

function displayCandidates(candidates) {
    const tableBody = $('#candidatesTable');
    tableBody.empty();

    if (candidates.length === 0) {
        tableBody.html('<tr><td colspan="2" class="text-center">No hay registros disponibles</td></tr>');
        return;
    }

    candidates.forEach(function(candidate) {
        const row = `
            <tr>
                <td>${escapeHtml(candidate.nombre_completo)}</td>
                <td>${escapeHtml(candidate.correo)}</td>
            </tr>
        `;
        tableBody.append(row);
    });
}

function showAlert(type, title, message) {
    const modal = $('#alertModal');
    const icon = $('#alertIcon');

    if (type === 'success') {
        icon.html('<svg class="checkmark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52"><circle class="checkmark-circle" cx="26" cy="26" r="25" fill="none"/><path class="checkmark-check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8"/></svg>');
    } else {
        icon.html('<svg class="error-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52"><circle class="error-circle" cx="26" cy="26" r="25" fill="none"/><path class="error-cross" fill="none" d="M16 16 36 36 M36 16 16 36"/></svg>');
    }

    $('#alertTitle').text(title);
    $('#alertMessage').text(message);

    modal.addClass('show');
    modal.css('display', 'block');
    $('body').addClass('modal-open');
}

function closeModal() {
    const modal = $('#alertModal');
    modal.removeClass('show');
    modal.css('display', 'none');
    $('body').removeClass('modal-open');
}

function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, function(m) { return map[m]; });
}
