export interface User {
    id: number;
    name: string;
    email: string;
    username: string;
    phone: string;
    role: "host" | "guest";
    avatar?: string;
    bio?: string;
  }
  
  export let users: User[] = [
    {
      id: 1,
      name: "John Doe",
      email: "john.doe@example.com",
      username: "johndoe",
      phone: "+1234567890",
      role: "host",
      avatar: "https://i.pravatar.cc/150?img=1",
      bio: "Experienced host with a passion for hospitality"
    },
    {
      id: 2,
      name: "Jane Smith",
      email: "jane.smith@example.com",
      username: "janesmith",
      phone: "+1234567891",
      role: "guest",
      avatar: "https://i.pravatar.cc/150?img=2",
      bio: "Travel enthusiast exploring the world"
    },
    {
      id: 3,
      name: "Mike Johnson",
      email: "mike.johnson@example.com",
      username: "mikej",
      phone: "+1234567892",
      role: "host",
      avatar: "https://i.pravatar.cc/150?img=3",
      bio: "Property owner sharing beautiful spaces"
    }
  ];