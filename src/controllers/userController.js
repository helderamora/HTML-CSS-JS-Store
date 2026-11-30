const usuariosSalvos = [];

export const getUsers = (req, res) => {
    res.json({
        success: true,
        data: usuariosSalvos
    });
};

export const createUser = (req, res) => {

    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({
            success: false,
            message: "Nome e E-mail são obrigatórios!"
        });
    }

    const novoUsuario = {
        id: Math.floor(Math.random() * 10000),
        name,
        email
    };

    usuariosSalvos.push(novoUsuario);

    res.status(201).json({
        success: true,
        message: "Usuário criado com sucesso!",
        data: novoUsuario
    });
}