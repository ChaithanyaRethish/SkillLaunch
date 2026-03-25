const USERS_KEY = "skilllaunch_users";
const CURRENT_USER_KEY = "skilllaunch_current_user";
const VALID_ROLES = ["learner", "provider", "admin"];

const readUsers = () => {
  const raw = localStorage.getItem(USERS_KEY);
  if (!raw) return [];

  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const saveUsers = (users) => {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

const saveCurrentUser = (user) => {
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
};

const authService = {
  login: async (email, password) => {
    const users = readUsers();
    const user = users.find(
      (item) => item.email === email && item.password === password
    );

    if (!user) {
      return {
        success: false,
        message: "Invalid email or password",
        user: null,
      };
    }

    const sessionUser = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    };

    saveCurrentUser(sessionUser);

    return {
      success: true,
      message: "Login successful",
      user: sessionUser,
    };
  },

  register: async (userData) => {
    const users = readUsers();
    const email = userData?.email?.trim()?.toLowerCase();
    const role = VALID_ROLES.includes(userData?.role) ? userData.role : "learner";

    if (!email || !userData?.password) {
      return {
        success: false,
        message: "Email and password are required",
      };
    }

    const exists = users.some((item) => item.email === email);
    if (exists) {
      return {
        success: false,
        message: "User already exists",
      };
    }

    const newUser = {
      id: Date.now(),
      name: userData?.name || "New User",
      email,
      password: userData.password,
      role,
    };

    users.push(newUser);
    saveUsers(users);

    const sessionUser = {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
    };

    saveCurrentUser(sessionUser);

    return {
      success: true,
      message: "Registration successful",
      user: sessionUser,
    };
  },

  logout: async () => {
    localStorage.removeItem(CURRENT_USER_KEY);
    return {
      success: true,
      message: "Logout successful",
    };
  },

  getCurrentUser: () => {
    const raw = localStorage.getItem(CURRENT_USER_KEY);
    if (!raw) return null;

    try {
      return JSON.parse(raw);
    } catch {
      return null;
    }
  },
};

export default authService;
