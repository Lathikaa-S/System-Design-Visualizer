export function createTeamController(teamService) {
  return {
    async list(request, response, next) {
      try {
        response.status(200).json({ teams: await teamService.listForUser(request.auth.userId) });
      } catch (error) { next(error); }
    },
  };
}
