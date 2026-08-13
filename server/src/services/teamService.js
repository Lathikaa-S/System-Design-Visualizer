export function createTeamService(pool) {
  return {
    async listForUser(userId) {
      const result = await pool.query(
        `SELECT t.id, t.name, tm.role
         FROM teams t
         JOIN team_members tm ON tm.team_id = t.id
         WHERE tm.user_id = $1`,
        [userId],
      );
      return result.rows;
    },
  };
}
