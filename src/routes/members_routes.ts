import {Router} from "express";
import {getAllMembers, updateMembers} from "../services/memebership.service";

const membersRoute =Router();

membersRoute.get('/',getAllMembers)
membersRoute.put('/',updateMembers)

export default membersRoute