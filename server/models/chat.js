const mongoose = require('mongoose');


const chatSchema = new mongoose.Schema({
    from:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    to:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    mtype:{
        type:String,
        enum: ['text', 'image','video','sticker'],
    },

    updateAt: {
        type: Date,
        default: Date.now
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
})




const Chat = mongoose.model('Chat', chatSchema);
module.exports = Chat;