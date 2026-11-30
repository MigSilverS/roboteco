<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Conteudo;
use App\Models\Usuario;
use Illuminate\Http\Request;

class AdminController extends Controller
{
    public function index()
    {
        $qtd_alunos = Usuario::where('tipId', 1)->count();
        $qtd_conteudos = Conteudo::count();
        return response()->json(['qtd_alunos' => $qtd_alunos, 'qtd_conteudos' => $qtd_conteudos]);
    }
}
