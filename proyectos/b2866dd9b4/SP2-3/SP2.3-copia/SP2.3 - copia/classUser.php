<?php

class User {
    public $id;
    public $nombre_completo;
    public $fecha_nacimiento;
    public $nivel_educativo;
    public $telefono;
    public $horas_programando;
    public $correo_electronico;
    public $nickname;
    public $REPLACE_WITH_LOCAL_VALUE;

    public function __construct(
        $id = null, $nombre_completo = null, $fecha_nacimiento = null,
        $nivel_educativo = null, $telefono = null, $horas_programando = null,
        $correo_electronico = null, $nickname = null, $REPLACE_WITH_LOCAL_VALUE = null
    ) {
        $this->id = $id;
        $this->nombre_completo = $nombre_completo;
        $this->fecha_nacimiento = $fecha_nacimiento;
        $this->nivel_educativo = $nivel_educativo;
        $this->telefono = $telefono;
        $this->horas_programando = $horas_programando;
        $this->correo_electronico = $correo_electronico;
        $this->nickname = $nickname;
        $this->REPLACE_WITH_LOCAL_VALUE = $REPLACE_WITH_LOCAL_VALUE;
    }
}
?>