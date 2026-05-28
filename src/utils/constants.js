export const userRolesEnum = {
  ADMIN: "admin",
  PROJECT_ADMIN: "project_admin",
  MEMBER: "member",
};

export const AvailableUserRole = Object.values(userRolesEnum);

export const TaskStatus = {
    DONE: "done",
    TODO:"todo",
    IN_PROGRESS:"in_progress",

}

export const AvailableTaskStatues = Object.values(TaskStatus);