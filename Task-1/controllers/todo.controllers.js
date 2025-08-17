const Todo = require("../models/todo.schema");

module.exports.createTodo = async(req,res)=>{
    try {
        const {task,status} = req.body;
        const todo = await Todo.create({
            task
        })
        res.status(200).json({todo});
    } catch (error) {
        res.status(500).json({message:error.message});
    }
};

module.exports.getAllTodos = async(req,res)=>{
    try {
        const todos = await Todo.find();
        res.status(200).json({todos});
    } catch (error) {
        res.status(500).json({message:error.message});
    }
};

module.exports.deleteTodo = async(req,res)=>{
    try {
        const {id} = req.params;
        await Todo.findByIdAndDelete(id);
        res.status(200).json({message:"Todo Item Successfully Deleted!!!"});
    } catch (error) {
        res.status(500).json({message:error.message});
    }
};

module.exports.editTodo = async(req,res)=>{
    try {
        const {task} = req.body;
        const {id} = req.params;
        const result = await Todo.findByIdAndUpdate(id,{task:task});
        res.status(200).json({result});
    } catch (error) {
        res.status(500).json({message:error.message});
    }
};

module.exports.updateTodo = async(req,res)=>{
    try {
        const {id} = req.params;
        const todo = await Todo.findById(id);
        todo.status = !todo.status;
        await todo.save();
        res.status(200).json({message:"Todo status successfully updated"});
    } catch (error) {
        res.status(500).json({message:error.message});
    }
};

module.exports.searchTodo = async(req,res)=>{
    try {
        const {search} = req.query;
        const matchedTodos = await Todo.find({task:{$regex:search,$options:"i"}});
        res.status(200).json({todos:matchedTodos});
    } catch (error) {
        res.status(500).json({message:error.message});
    }
};

module.exports.filterTodo = async(req,res)=>{
    try {
        const {filter} = req.query;

        if(!filter){
            throw new Error("Filter is required.");
        }
        if(filter == "all"){
            let todos = await Todo.find();
            return res.status(200).json({todos});
        }
        let todos = await Todo.find({status:filter=="active"?false:true});
        return res.status(200).json({todos});
    } catch (error) {
        res.status(500).json({message:error.message});
    }
};

module.exports.clearActiveTodos = async(req,res)=>{
    try {
        const result = await Todo.deleteMany({status : true});
        res.status(200).json({message:"All active tasks deleted successfully!"});
    } catch (error) {
        res.status(500).json({message:error.message});
    }
};