<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

use App\Http\Requests\CadastroRequest;
use App\Models\Usuario;

class AuthController extends Controller
{
    public function login(Request $request)
    {
        $credenciais = $request->validate([
            'usuEmail' => 'required|email',
            'usuSenha' => 'required|string'
        ]);

        if (!Auth::attempt([
            'usuEmail' => $credenciais['usuEmail'],
            'password' => $credenciais['usuSenha']
        ])) {
            return response()->json([
                'message' => 'E-mail ou senha inválidos.'
            ], 401);
        }

        $request->session()->regenerate();

        return response()->json([
            'message' => 'Login realizado com sucesso!',
            'usuario' => Auth::user()
        ], 200);
    }

    public function register(CadastroRequest $request)
    {
        $dados = $request->validated();

        $usuario = Usuario::create([
            'usuName' => $dados['usuNome'],
            'usuEmail' => $dados['usuEmail'],
            'usuSenha' => bcrypt($dados['usuSenha']),
            'tipId' => $dados['tipId']
        ]);

        return response()->json([
            'message' => 'Usuário registrado com sucesso!',
            'usuario' => $usuario
        ], 201);
    }

    public function logout(Request $request)
    {
        Auth::guard('web')->logout();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return response()->json([
            'message' => 'Logout realizado com sucesso!'
        ]);
    }
}
