const express = require('express');
const router = express.Router();
const MenuItem = require('./../models/MenuItem');

router.post('/', async (req, res) => {
    try{
        const  data = req.body;
        const newMenuItem = new MenuItem(data);
        const response = await newMenuItem.save();

        console.log('Menu Item Data Saved');
        res.status(200).json(response);

    }
    catch(error){
        console.log(error);
        res.status(500).json({
            error : 'Internal Server Error'
        });
    }
});

router.get('/', async (req, res) => {
    try{
        const data = await MenuItem.find();
        console.log('Data fetched');
        res.status(200).json(data);
    }
    catch(error){
        console.log(error);

        res.status(500).json({
            error : 'Internal Server Error'
        });

    }
});

router.get('/:taste', async (req, res) => {
    const taste = req.params.taste;
    if(taste == 'sweet' || taste == 'sour' || taste == 'spicy'){
        try{
            const data = await MenuItem.find({taste : taste});
            console.log('Data fetched');
            res.status(200).json(data);
        }
        catch(err){
            res.status(500).json({err : 'Internal server error'});
        }
    }
    else{
        res.status(404).json({error : 'Invalid taste'});
    }
})

module.exports = router;