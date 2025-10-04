const express = require('express');
const router = express.Router();
const Person = require('./../models/Person');

router.post('/', async (req, res) => {
    try{
        const data = req.body;
        const newPerson = new Person(data);
        const response = await newPerson.save();

        console.log('Data saved');
        res.status(200).json(response);
    }
    catch(error){
        console.log(error);
        res.status(500).json({
            error : 'Internal Server Error'
        });
    }
});

router.get('/:workType', async (req, res) => {
    try{
        const workType = req.params.workType;
        if(workType == 'chef' || workType == 'manager' || workType == 'waiter'){
            const response = await Person.find({work : workType});
            console.log('Data fetched');
            res.status(200).json(response);
        }
        else{
            res.status(404).json({error : 'Invalid work type'});
        }
    }
    catch(err){
        console.log(err);
        res.status(500).json({error : 'Internal server error'});
    }
});

router.put('/:id', async (req, res) => {
    try{
        const personId = req.params.id;
        const personUpdatedData = req.body;

        const response = await Person.findByIdAndUpdate(personId, personUpdatedData, {
            new : true,
            runValidators : true
        });

        if(response == null){
            return res.status(404).json({error : 'Not found'});
        }
        console.log('Data updated');
        res.status(200).json(response);

    }
    catch(err){
        console.log(err);
        res.status(500).json({error : 'Internal server error'});
    }
});

module.exports = router;