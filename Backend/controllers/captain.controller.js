const blacklistTokenModel = require('../models/blacklistToken.model');
const captainModel =require('../models/captain.model');
const captainService = require('../services/captain.service');
const {validationResult} = require('express-validator');


module.exports.registerCaptain = async (req, res, next) => {
    try {
        console.log('[registerCaptain] incoming body:', JSON.stringify(req.body));

        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            console.log('[registerCaptain] validation errors:', errors.array());
            return res.status(400).json({ errors: errors.array() });
        }

        const { fullname, email, password, vehicle } = req.body;

        const isCaptainAlreadyExist = await captainModel.findOne({ email });
        if (isCaptainAlreadyExist) {
            console.log('[registerCaptain] captain already exists:', email);
            return res.status(400).json({ message: 'Captain already exist' });
        }

        const hashedPassword = await captainModel.hashPassword(password);

        const captain = await captainService.createCaptain({
            firstname: fullname.firstname,
            lastname: fullname.lastname,
            email,
            password: hashedPassword,
            color: vehicle.color,
            plate: vehicle.plate,
            capacity: vehicle.capacity,
            vehicleType: vehicle.vehicleType,
        });

        // In case create returns null/undefined
        if (!captain || !captain.generateAuthToken) {
            console.error('[registerCaptain] Invalid captain returned from service:', captain);
            return res.status(500).json({ message: 'Failed to create captain' });
        }

        const token = captain.generateAuthToken();

        res.status(201).json({ token, captain });
    } catch (err) {
        console.error('[registerCaptain] unexpected error:', err);
        // Send a safe error message and the error stack in development
        return res.status(500).json({ message: 'Internal server error', error: err.message });
    }
};


module.exports.loginCaptain =async(req , res, next)=>{
    const errors= validationResult(req);
    if(!errors.isEmpty())
    {
        return res.status(400).json({errors: errors.array()});
    }

    const {email,password} =req.body;

    const captain = await captainModel.findOne({email}).select('+password');

    if(!captain)
    {
        return res.status(401).json({message:'Invalid email or password'});
    }

    const isMatch = await captain.comparePassword(password);

    if(!isMatch)
    {
        return res.status(401).json({message: 'Invalid email or password'});
    }

    const token = captain.generateAuthToken();

    res.cookie('token',token);

    res.status(200).json({token,captain});
    

}

module.exports.getCaptainProfile = async(req , res , next)=>{
    res.status(200).json({captain: req.captain});
}

module.exports.logoutCaptain = async(req, res, next)=>{
    const token = req.cookies.token || req.headers.authorization?.split(' ')[ 1 ];

    await blacklistTokenModel.create({token});

    res.clearCookie('token');

    res.status(200).json({message:'Logout Successfully'});
}