export interface IDialog {
  open: boolean;
  setOpen: (v: boolean) => void;
  select?: any;
}

export interface ICategory {
  _id: string;
  name: string;
  image: string;
  slug: string;
  status?: boolean;
  totalProducts?: number;
  createdAt: string;
  updatedAt: string;
  __v?: number;
}
export interface ICategoryApiRes {
  success: boolean;
  message: string;
  category?: ICategory;
}

export interface IAllCategoryApiRes {
  success: boolean;
  message: string;
  category: ICategory[];
}

export interface ICartInterface {
  _id: string;
  name: string;
  price: number;
  images: string;
  quantity: number;
}
export interface CartState {
  cart: ICartInterface[];
}
export interface IProductCategory {
  _id: string;
  name: string;
  image: string;
  slug: string;
}
export interface IProduct {
  _id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  discountPrice: number;
  stock: number;
  images: string[];
  category: string | IProductCategory;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface IProductApiResCreate {
  success: boolean;
  message: string;
  product: IProduct;
}

export interface IProductApiRes {
  success: boolean;
  message: string;
  products: IProduct[];
  totalProduct?: number;
}
export interface IUser {
  _id: string;
  name: string;
  email: string;
  profilePic?: string;
  role: "user" | "admin";

  order: string; 

  createdAt: string;
  updatedAt: string;
}

export interface IUserResponse {
  success: boolean;
  message: string;
  user: IUser;
}
export interface IGetAllUserResponse {
  success: boolean;
  message: string;
  user: IUser[];
}
