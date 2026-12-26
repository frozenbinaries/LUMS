<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class CheckRole
{
    public function handle(
        Request $request,
        Closure $next,
        string $role
    ): Response {
        $user = $request->user();

        if (!$user) {
            return redirect()->route('login');
        }

        if ($user->role !== $role) {
            return match ($user->role) {
                'manager' => redirect()->route('manager.dashboard'),
                'user' => redirect()->route('user.dashboard'),
                default => abort(403, 'Unauthorized access.'),
            };
        }

        return $next($request);
    }
}
