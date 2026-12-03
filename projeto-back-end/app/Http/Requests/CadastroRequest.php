<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class CadastroRequest extends FormRequest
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
            'usuNome' => 'required|string|max:255',
            'usuEmail' => 'required|email|unique:tblUsuarios,usuEmail',
            'usuSenha' => 'required|string|min:6|confirmed',
            'tipId' => 'required|integer|exists:tblTipoUsuario,tipId',
        ];
    }
}
