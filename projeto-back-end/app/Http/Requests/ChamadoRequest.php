<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class ChamadoRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'chaMensagem' => 'required|string',
            'chaData_Abertura'  => 'date',
            'chaData_Fechamento' => 'date',
            'staId' => 'required|integer|exists:tblStatusChamado,staId',
            'usuId' => 'required|integer|exists:tblUsuarios,usuId',
            'admId' => 'required|integer|exists:tblAdmin,admId'
        ];
    }
}
