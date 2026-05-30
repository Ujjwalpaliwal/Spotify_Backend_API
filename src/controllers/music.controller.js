const musicModel = require("../models/music.model");
const albumModel = require("../models/album.model");
const { uploadFile } = require("../services/storage.service");


async function createMusic(req, res) {

    let decoded = req.user;
    
    const { title } = req.body;
    if (!title) {
        return res.status(400).json({ error: "Title is required" });
    }

    const file = req.file;
    if (!file) {
        return res.status(400).json({ error: "Music file is required under field name 'music'" });
    }

    try {
        const result = await uploadFile(file.buffer.toString('base64'));
        const music = await musicModel.create({
            uri: result.url,
            title,
            artist: req.user.id,
            image: result.url,
        });

        return res.status(201).json({
            message: "Music created successfully",
            music: {
                id: music._id,
                title: music.title,
                artist: music.artist,
                uri: music.uri,
                image: music.image,
            }
        });
    } catch (error) {
        console.error("Error creating music:", error);
        return res.status(500).json({ error: "Internal server error: " + error.message });
    }
}

async function createAlbum(req, res) {
    const { title, musics } = req.body;
    if (!title) {
        return res.status(400).json({ error: "Title is required" });
    }

    if (!musics || musics.length === 0) {
        return res.status(400).json({ error: "Musics is required" });
    }

    try {
        const album = await albumModel.create({
            title,
            artist: req.user.id,
            musics: musics,
        });

        return res.status(201).json({
            message: "Album created successfully",
            album: {
                id: album._id,
                title: album.title,
                artist: album.artist,
                musics: album.musics,
            }
        });
    } catch (error) {
        console.error("Error creating album:", error);
        return res.status(500).json({ error: "Internal server error: " + error.message });
    }
}

async function getAllMusics(req, res) {
    try {
        const musics = await musicModel
            .find()
            .populate("artist", "username email");

        return res.status(200).json({
            message: "Musics fetched successfully",
            musics: musics,
        });
    } catch (error) {
        console.error("Error fetching musics:", error);
        return res.status(500).json({ error: "Internal server error: " + error.message });
    }
}

async function getAllAlbums(req, res) {
    try {
        const albums = await albumModel.find().select("title artist ").populate("artist", "username email");

        return res.status(200).json({
            message: "Albums fetched successfully",
            albums: albums,
        });
    } catch (error) {
        console.error("Error fetching albums:", error);
        return res.status(500).json({ error: "Internal server error: " + error.message });
    }
}

async function getAlbumById(req, res) {
    try {
        const albumId = req.params.albumId;
        const album = await albumModel.findById(albumId).populate("artist", "username email").populate("musics");
        if (!album) {
            return res.status(404).json({ error: "Album not found" });
        }

        return res.status(200).json({
            message: "Album fetched successfully",
            album: album,
        });
    } catch (error) {
        console.error("Error fetching album:", error);
        return res.status(500).json({ error: "Internal server error: " + error.message });
    }
}

module.exports = { createMusic, createAlbum, getAllMusics, getAllAlbums, getAlbumById };