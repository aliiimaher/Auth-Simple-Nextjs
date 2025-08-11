export interface RandomUserName {
  first?: string;
  last?: string;
  title?: string;
}
export interface RandomUserPicture {
  large?: string;
  medium?: string;
  thumbnail?: string;
}
export interface RandomUserLogin {
  uuid?: string;
}
export interface RandomUser {
  name?: RandomUserName;
  email?: string;
  picture?: RandomUserPicture;
  login?: RandomUserLogin;
  [k: string]: unknown;
}

export interface AppUser {
  id: string;
  name: string;
  email?: string;
  avatar?: string;
  raw?: unknown;
}
