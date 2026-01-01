type LoginResponse = {
  message: string;
  data: Data | null;
};

type Data = {
  id: string;
  name: string;
  email: string;
  password: string;
  createdAt: string;
  updatedAt: string;
  isVerified: boolean;
  isAdmin: boolean;
  isDeleted: boolean;
};

export default LoginResponse;
