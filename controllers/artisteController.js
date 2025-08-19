
// const Artiste = require('../models/artiste');
const artisteModel = require('../models/artiste');

exports.createArtiste = async (req, res) => {
    try {
      // Extract the neccessary fields from the request body
        const {name,gender,genre,record_label,is_married,country}=req.body;

        // Create a new Instance of the model and save to the database automatically
        const newArtiste = await artisteModel.create({
          name,
          gender,
          record_label,
          is_married,
          country,
          genre
        });


        // Send a success response
        res.status(201).json({
          massage: 'Create successfully',
          data: newArtiste
        })


    } catch (error) {
        res.status(500).json({
          message: error.message
        })
    }
 };

//  Read: Get all Artiste

exports.getAllArtiste = async (req,res) => {
  try {
    //  Find all artiste
    const allArtistes = await artisteModel.findAll()
    res.status(200).json({
      message: "All artiste in the database",
      total: allArtistes.length,
      data: allArtistes
    })
  } catch (error) {
    res.status(500).json({
      message: error.massage
    })
  }
};

exports.getOneArtiste = async (req, res) => {
  try {
    const {id} = req.params;
    const Artiste = await artisteModel.findByPk(id);
    if (!Artiste) {
      res.status(404).json({
        message: `Artiste with ${id} not found`
      })
    }
    res.status(200).json({
      message: "Artiste found",
      data: Artiste
    })
  } catch (error) {
    
  }
}

//  exports.getAllArtiste = async (req, res) => {

//  }

exports.updateArtiste = async (req, res) => {
    try {
        const { id } = req.params;
        let Artiste = await artisteModel.findByPk(id);
        if (!Artiste) {
            return res.status(404).json({
                message: "Artiste with ${id} not found"
            });
        }
        Artiste = await artisteModel.update(req.body, {
            where: { id }
        });
        res.status(200).json({
            message: "Artiste updated successfully",
            data: Artiste
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
}

exports.deleteArtiste = async (req, res) => {
    try {
        const { id } = req.params;
        let Artiste = await artisteModel.findByPk(id);
        if (!Artiste) {
            return res.status(404).json({
                message: "Artiste with ${id} not found"
            });
        }
        await artisteModel.destroy({
            where: { id }
        });
        res.status(200).json({
            message: "Artiste deleted successfully",
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};