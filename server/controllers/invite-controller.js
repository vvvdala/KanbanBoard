import inviteService from "../service/invite-service.js";

class InviteController {
  async createLink(req, res, next) {
    try {
      const createdById = req.user.id;
      const boardId = req.params.id;
      const { role } = req.body;
      const result = await inviteService.createLink(boardId, createdById, role);
      return res.json(result);
    } catch (error) {
      next(error);
    }
  }

  async acceptInvite(req, res, next) {
    try {
      const userId = req.user.id;
      const token = req.params.token;
      const result = await inviteService.acceptInvite(userId, token);
      return res.json(result);
    } catch (error) {
      next(error);
    }
  }
}

export default new InviteController();
