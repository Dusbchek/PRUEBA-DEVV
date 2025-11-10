<?php
require_once 'config.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $input = file_get_contents('php://input');
    $data = json_decode($input, true);

    if (!$data) {
        echo json_encode([
            'success' => false,
            'message' => 'Error: Datos JSON inválidos'
        ]);
        exit;
    }

    $nombreCompleto = trim($data['nombre_completo'] ?? '');
    $edad = intval($data['edad'] ?? 0);
    $sexo = trim($data['sexo'] ?? '');
    $fechaNacimiento = trim($data['fecha_nacimiento'] ?? '');
    $correo = trim($data['correo'] ?? '');

    if (empty($nombreCompleto) || empty($edad) || empty($sexo) || empty($fechaNacimiento) || empty($correo)) {
        echo json_encode([
            'success' => false,
            'message' => 'Error: Todos los campos son obligatorios'
        ]);
        exit;
    }

    if ($edad < 18 || $edad > 59) {
        echo json_encode([
            'success' => false,
            'message' => 'Error: La edad debe estar entre 18 y 59 años'
        ]);
        exit;
    }

    if (!filter_var($correo, FILTER_VALIDATE_EMAIL)) {
        echo json_encode([
            'success' => false,
            'message' => 'Error: Correo electrónico inválido'
        ]);
        exit;
    }

    $candidateData = [
        'nombre_completo' => $nombreCompleto,
        'edad' => $edad,
        'sexo' => $sexo,
        'fecha_nacimiento' => $fechaNacimiento,
        'correo' => $correo
    ];

    $result = supabaseRequest('candidates', 'POST', $candidateData);

    if ($result['code'] === 201) {
        echo json_encode([
            'success' => true,
            'message' => 'Datos almacenados correctamente'
        ]);
    } else {
        echo json_encode([
            'success' => false,
            'message' => 'Error al guardar los datos en la base de datos'
        ]);
    }
} else {
    echo json_encode([
        'success' => false,
        'message' => 'Método no permitido'
    ]);
}
?>
