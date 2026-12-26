<?php

namespace App\Http\Responses;

use Illuminate\Http\Request;
use Laravel\Fortify\Contracts\LoginResponse as LoginResponseContract;
use Symfony\Component\HttpFoundation\Response;

class LoginResponse implements LoginResponseContract
{
    public function toResponse($request): Response
    {
        $user = $request->user();

        // Handle JSON requests
        if ($request->wantsJson()) {
            return response()->json([
                'two_factor' => false,
                'redirect' => $this->redirectPath($user),
            ]);
        }

        return redirect($this->redirectPath($user));
    }

    private function redirectPath($user): string
    {
        return match ($user->role) {
            'manager' => route('manager.dashboard'),
            'user'    => route('user.dashboard'),
            default   => '/',
        };
    }
}