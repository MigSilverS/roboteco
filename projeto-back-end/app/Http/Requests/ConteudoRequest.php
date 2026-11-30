<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class ConteudoRequest extends FormRequest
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
            'conTitulo'    => 'required|string|max:150',
            'conDescricao' => 'nullable|string',
            'conApostila'  => 'nullable|string|max:255',
            'conVideo'     => 'nullable|string|max:255',
            'catId'        => 'required|integer|exists:tblCategoriaConteudo,catId',
            'conNivel'     => 'nullable|string|max:80',
            'conStatus'    => 'nullable|string|max:80',
        ];
    }
}
