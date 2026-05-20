import { t } from "elysia";

import { __transformDate__ } from "./__transformDate__";

import { __nullable__ } from "./__nullable__";

export const TaskPlain = t.Object(
  {
    id: t.String(),
    githubIssueId: t.Integer(),
    repoOwner: t.String(),
    repoName: t.String(),
    title: t.String(),
    description: t.String(),
    body: t.String(),
    state: t.Union([t.Literal("OPEN"), t.Literal("CLOSED")], {
      additionalProperties: false,
    }),
    createdAt: t.Date(),
    UpdatedAt: t.Date(),
  },
  { additionalProperties: false },
);

export const TaskRelations = t.Object(
  {
    analyses: t.Array(
      t.Object(
        {
          id: t.String(),
          taskId: t.String(),
          pullRequestId: t.String(),
          confidenceScore: t.Number(),
          reasoning: t.String(),
          status: t.Union(
            [
              t.Literal("PENDING"),
              t.Literal("APPROVED"),
              t.Literal("REJECTED"),
            ],
            { additionalProperties: false },
          ),
          createdAt: t.Date(),
        },
        { additionalProperties: false },
      ),
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
);

export const TaskPlainInputCreate = t.Object(
  {
    repoOwner: t.String(),
    repoName: t.String(),
    title: t.String(),
    description: t.String(),
    body: t.String(),
    state: t.Union([t.Literal("OPEN"), t.Literal("CLOSED")], {
      additionalProperties: false,
    }),
  },
  { additionalProperties: false },
);

export const TaskPlainInputUpdate = t.Object(
  {
    repoOwner: t.Optional(t.String()),
    repoName: t.Optional(t.String()),
    title: t.Optional(t.String()),
    description: t.Optional(t.String()),
    body: t.Optional(t.String()),
    state: t.Optional(
      t.Union([t.Literal("OPEN"), t.Literal("CLOSED")], {
        additionalProperties: false,
      }),
    ),
  },
  { additionalProperties: false },
);

export const TaskRelationsInputCreate = t.Object(
  {
    analyses: t.Optional(
      t.Object(
        {
          connect: t.Array(
            t.Object(
              {
                id: t.String({ additionalProperties: false }),
              },
              { additionalProperties: false },
            ),
            { additionalProperties: false },
          ),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { additionalProperties: false },
);

export const TaskRelationsInputUpdate = t.Partial(
  t.Object(
    {
      analyses: t.Partial(
        t.Object(
          {
            connect: t.Array(
              t.Object(
                {
                  id: t.String({ additionalProperties: false }),
                },
                { additionalProperties: false },
              ),
              { additionalProperties: false },
            ),
            disconnect: t.Array(
              t.Object(
                {
                  id: t.String({ additionalProperties: false }),
                },
                { additionalProperties: false },
              ),
              { additionalProperties: false },
            ),
          },
          { additionalProperties: false },
        ),
      ),
    },
    { additionalProperties: false },
  ),
);

export const TaskWhere = t.Partial(
  t.Recursive(
    (Self) =>
      t.Object(
        {
          AND: t.Union([Self, t.Array(Self, { additionalProperties: false })]),
          NOT: t.Union([Self, t.Array(Self, { additionalProperties: false })]),
          OR: t.Array(Self, { additionalProperties: false }),
          id: t.String(),
          githubIssueId: t.Integer(),
          repoOwner: t.String(),
          repoName: t.String(),
          title: t.String(),
          description: t.String(),
          body: t.String(),
          state: t.Union([t.Literal("OPEN"), t.Literal("CLOSED")], {
            additionalProperties: false,
          }),
          createdAt: t.Date(),
          UpdatedAt: t.Date(),
        },
        { additionalProperties: false },
      ),
    { $id: "Task" },
  ),
);

export const TaskWhereUnique = t.Recursive(
  (Self) =>
    t.Intersect(
      [
        t.Partial(
          t.Object({ id: t.String() }, { additionalProperties: false }),
          { additionalProperties: false },
        ),
        t.Union([t.Object({ id: t.String() })], {
          additionalProperties: false,
        }),
        t.Partial(
          t.Object({
            AND: t.Union([
              Self,
              t.Array(Self, { additionalProperties: false }),
            ]),
            NOT: t.Union([
              Self,
              t.Array(Self, { additionalProperties: false }),
            ]),
            OR: t.Array(Self, { additionalProperties: false }),
          }),
          { additionalProperties: false },
        ),
        t.Partial(
          t.Object(
            {
              id: t.String(),
              githubIssueId: t.Integer(),
              repoOwner: t.String(),
              repoName: t.String(),
              title: t.String(),
              description: t.String(),
              body: t.String(),
              state: t.Union([t.Literal("OPEN"), t.Literal("CLOSED")], {
                additionalProperties: false,
              }),
              createdAt: t.Date(),
              UpdatedAt: t.Date(),
            },
            { additionalProperties: false },
          ),
        ),
      ],
      { additionalProperties: false },
    ),
  { $id: "Task" },
);

export const TaskSelect = t.Partial(
  t.Object(
    {
      id: t.Boolean(),
      githubIssueId: t.Boolean(),
      repoOwner: t.Boolean(),
      repoName: t.Boolean(),
      title: t.Boolean(),
      description: t.Boolean(),
      body: t.Boolean(),
      state: t.Boolean(),
      createdAt: t.Boolean(),
      UpdatedAt: t.Boolean(),
      analyses: t.Boolean(),
      _count: t.Boolean(),
    },
    { additionalProperties: false },
  ),
);

export const TaskInclude = t.Partial(
  t.Object(
    { state: t.Boolean(), analyses: t.Boolean(), _count: t.Boolean() },
    { additionalProperties: false },
  ),
);

export const TaskOrderBy = t.Partial(
  t.Object(
    {
      id: t.Union([t.Literal("asc"), t.Literal("desc")], {
        additionalProperties: false,
      }),
      githubIssueId: t.Union([t.Literal("asc"), t.Literal("desc")], {
        additionalProperties: false,
      }),
      repoOwner: t.Union([t.Literal("asc"), t.Literal("desc")], {
        additionalProperties: false,
      }),
      repoName: t.Union([t.Literal("asc"), t.Literal("desc")], {
        additionalProperties: false,
      }),
      title: t.Union([t.Literal("asc"), t.Literal("desc")], {
        additionalProperties: false,
      }),
      description: t.Union([t.Literal("asc"), t.Literal("desc")], {
        additionalProperties: false,
      }),
      body: t.Union([t.Literal("asc"), t.Literal("desc")], {
        additionalProperties: false,
      }),
      createdAt: t.Union([t.Literal("asc"), t.Literal("desc")], {
        additionalProperties: false,
      }),
      UpdatedAt: t.Union([t.Literal("asc"), t.Literal("desc")], {
        additionalProperties: false,
      }),
    },
    { additionalProperties: false },
  ),
);

export const Task = t.Composite([TaskPlain, TaskRelations], {
  additionalProperties: false,
});

export const TaskInputCreate = t.Composite(
  [TaskPlainInputCreate, TaskRelationsInputCreate],
  { additionalProperties: false },
);

export const TaskInputUpdate = t.Composite(
  [TaskPlainInputUpdate, TaskRelationsInputUpdate],
  { additionalProperties: false },
);
