import {
  and,
  eq,
  studentProfiles,
  users,
  type DbClient,
} from "@mademy/db";

type Database = DbClient["db"];

export async function getStudentProfile(db: Database, userId: string) {
  const [student] = await db
    .select({
      user: {
        id: users.id,
        email: users.email,
        name: users.name,
      },
      profile: {
        board: studentProfiles.board,
        grade: studentProfiles.grade,
        preferredLanguage: studentProfiles.preferredLanguage,
        timezone: studentProfiles.timezone,
        onboardingCompleted: studentProfiles.onboardingCompleted,
      },
    })
    .from(users)
    .innerJoin(studentProfiles, eq(studentProfiles.userId, users.id))
    .where(and(eq(users.id, userId), eq(users.status, "active")))
    .limit(1);

  return student ?? null;
}
