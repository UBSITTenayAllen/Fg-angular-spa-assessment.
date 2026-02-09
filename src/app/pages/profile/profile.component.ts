interface UserProfile {
  name: string;
  email: string;
  age: number;
  location: string;
  bio: string;
}

export class ProfileComponent {
  user: UserProfile = {
    name: 'Juan Dela Cruz',
    email: 'juan@example.com',
    age: 21,
    location: 'Philippines',
    bio: 'Angular student and web developer'
  };
}
