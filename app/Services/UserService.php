<?php

namespace App\Services;

use App\Models\User;

class UserService
{
    protected $model;

    public function __construct()
    {
        $this->model = new User();
    }

    public function create(array $data): User
    {
        $user = new $this->model;
        $user->name = $data['name'];
        $user->email = $data['email'];
        $user->password = bcrypt($data['password']);
        $user->save();

        return $user;
    }
}
