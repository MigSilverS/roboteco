<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\ConteudoRequest;
use App\Models\Conteudo;
use Illuminate\Http\Request;

class ConteudoController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $porPagina = (int) request()->query('per_page', 5);
        $porPagina = $porPagina > 0 ? min($porPagina, 100) : 5;

        $dados = Conteudo::with('categoria')->paginate($porPagina);
        return response()->json($dados);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(ConteudoRequest $request)
    {
        $conteudo = Conteudo::create($request->validated());
        return response()->json($conteudo);
    }

    /**
     * Display the specified resource.
     */
    public function show(Conteudo $conteudo)
    {
        $conteudo->load('categoria');
        return response()->json($conteudo);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Conteudo $conteudo)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Conteudo $conteudo)
    {
        //
    }
}
