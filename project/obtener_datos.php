<?php
require_once 'config.php';

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $result = supabaseRequest('candidates?select=nombre_completo,correo&order=created_at.desc');

    if ($result['code'] === 200) {
        echo json_encode([
            'success' => true,
            'data' => $result['data']
        ]);
    } else {
        echo json_encode([
            'success' => false,
            'message' => 'Error al obtener los datos',
            'data' => []
        ]);
    }
} else {
    echo json_encode([
        'success' => false,
        'message' => 'Método no permitido',
        'data' => []
    ]);
}
?>
