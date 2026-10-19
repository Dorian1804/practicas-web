<?php
/* ============================================================
   obtener_gastos.php — Gestor de Gastos
   Devuelve todos los gastos registrados en formato JSON,
   ordenados del más reciente al más antiguo (forma de pila),
   junto con el total acumulado.
   ============================================================ */

// Cabecera JSON
header('Content-Type: application/json; charset=utf-8');

// ---- Incluir conexión ----
require_once 'conexion (1).php';

// ---- Consulta: todos los gastos, más reciente primero (DESC) ----
// Esto produce el efecto de "pila": el último añadido aparece arriba.
$sql = "SELECT id, descripcion, monto, fecha_registro 
        FROM gastos 
        ORDER BY id DESC";

$resultado = $conexion->query($sql);

if (!$resultado) {
    echo json_encode([
        'exito'   => false,
        'mensaje' => 'Error al obtener los gastos: ' . $conexion->error
    ]);
    exit;
}

// ---- Recopilar registros ----
$gastos = [];
while ($fila = $resultado->fetch_assoc()) {
    $gastos[] = $fila;
}

// ---- Calcular total acumulado ----
// Se hace con una consulta separada para mayor precisión con DECIMAL
$sqlTotal = "SELECT COALESCE(SUM(monto), 0) AS total FROM gastos";
$resTotal = $conexion->query($sqlTotal);
$total    = 0;

if ($resTotal) {
    $rowTotal = $resTotal->fetch_assoc();
    $total    = $rowTotal['total'];
}

// ---- Respuesta exitosa ----
echo json_encode([
    'exito'  => true,
    'gastos' => $gastos,
    'total'  => $total
]);

// ---- Cerrar recursos ----
$resultado->free();
$conexion->close();
?>
