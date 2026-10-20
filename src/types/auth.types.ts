export interface LoginCredentials {
    email:string;
    password:string;
}

export interface User{
    _id:string;
    username:string;
    firstName:string,
    lastName:string,
    createdAt:string,
    updatedAt:string,
    role:string;
    email:string;
    status:string;
}

export interface LoginResponse{
    token:string;
    error:string,
    user: User;
}

export interface CreateUserRequest {
  username: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role: string;
  status:string;
}


export interface UpdateUserRequest{
    username:string;
    firstName:string,
    lastName:string,
    role:string;
    email:string;
    status:string;
    password:string
}

export interface VerifyTokenResponse {
  success: boolean;
  user?: User;
}
