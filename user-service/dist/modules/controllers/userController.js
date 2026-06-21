import { AppError, getUserByIdService, loginUser, signupUser } from '../services/userService.js';
export async function signup(req, res) {
    try {
        const { email, name, password } = req.body;
        if (!email || !name || !password) {
            return res.status(400).json({ error: 'email, name, and password are required' });
        }
        const user = await signupUser({ email, name, password });
        res.status(201).json(user);
    }
    catch (err) {
        handleError(err, res);
    }
}
export async function login(req, res) {
    try {
        const { email, password } = req.body;
        const user = await loginUser({ email, password });
        res.json(user);
    }
    catch (err) {
        handleError(err, res);
    }
}
export async function getUserById(req, res) {
    try {
        const id = Number(req.params.id);
        const user = await getUserByIdService(id);
        res.json(user);
    }
    catch (err) {
        handleError(err, res);
    }
}
// shared error handling so we don't repeat this in every function
function handleError(err, res) {
    if (err instanceof AppError) {
        return res.status(err.statusCode).json({ error: err.message });
    }
    console.error(err);
    res.status(500).json({ error: 'something went wrong' });
}
//# sourceMappingURL=userController.js.map