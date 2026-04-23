import crypto from "crypto";
import {
  inviteRepository,
  membersRepository,
  boardRepository,
} from "../db/repository.js";

class InviteService {
  async createLink(boardId, userId, role = "editor") {
    const token = crypto.randomBytes(24).toString("hex");

    return await inviteRepository.createLink({
      Board_Id: boardId,
      Token: token,
      Created_By: userId,
      Role: role,
      Expires_At: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    });
  }

  async acceptInvite(userId, token) {
    const invite = await inviteRepository.findInvite(token);

    if (!invite) throw new Error("Invite doesn't exist.");
    if (invite.Expires_At < new Date())
      throw new Error("The invite has expired.");

    await membersRepository.addMember(userId, invite.Board_Id, invite.Role);
    return await boardRepository.findBoardById(invite.Board_Id);
  }
}

export default new InviteService();
