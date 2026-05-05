exports.hello = (req, res) => {
    res.status(200).json({
        status: "success",
        message: "welcome to Maqdis Academy"
    });
};

exports.tambahData = (req, res) => {
    res.status(200).json({
        data: 100,
        status: "berhasil"
    });
};

exports.hapusData = (req, res) => {
    res.status(200).json({
        data: 0,
        status: "berhasil hapus"
    });
};

exports.getSetoran = (req, res) => {
    res.status(200).json({
        message: "berhasil",
        id_setoran: 58,
        id_user: 3441,
        id_juz: 30
    });
};