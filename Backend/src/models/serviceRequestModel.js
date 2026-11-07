const mongoose = require("mongoose");


const serviceRequestSchema = new mongoose.Schema(
   {
        title: {
            type: string,
            required: [true, "Title is required"],
            trim: true,
            minlength: [3, "Title must be at least 3 characters"],
            maxlength: 100,
        },
        description:{ 
            type: String,
            required : true,

        },
        category:{ 
            type: String,
            required : true, 
        },
        status: { 
            type: String,
            required : true,   
        },
        createdBy : {
            type : mongoose.Schema.Types.ObjectId,
            ref : "users"
        }
    },
        {
            timestamps : true
        }
)

const serviceRequestModel = mongoose.model('ServiceRequest',serviceRequestSchema);
module.exports = serviceRequestModel;