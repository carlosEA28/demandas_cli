import { t } from "elysia";

import { __transformDate__ } from "./__transformDate__";

import { __nullable__ } from "./__nullable__";

export const AnalysisPlain = t.Object(
  {
    id: t.String(),
    taskId: t.String(),
    pullRequestId: t.String(),
    confidenceScore: t.Number(),
    reasoning: t.String(),
    status: t.Union(
      [t.Literal("PENDING"), t.Literal("APPROVED"), t.Literal("REJECTED")],
      { additionalProperties: false },
    ),
    createdAt: t.Date(),
  },
  { additionalProperties: false },
);

export const AnalysisRelations = t.Object(
  {
    task: t.Object(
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
    pullRequest: t.Object(
      {
        id: t.String(),
        githubPullRequestId: t.Integer(),
        repoOwner: t.String(),
        repoName: t.String(),
        title: t.String(),
        body: t.String(),
        state: t.Union(
          [t.Literal("OPEN"), t.Literal("CLOSED"), t.Literal("MERGED")],
          { additionalProperties: false },
        ),
        mergedAt: __nullable__(t.Date()),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
);

export const AnalysisPlainInputCreate = t.Object(
  {
    confidenceScore: t.Number(),
    reasoning: t.String(),
    status: t.Union(
      [t.Literal("PENDING"), t.Literal("APPROVED"), t.Literal("REJECTED")],
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
);

export const AnalysisPlainInputUpdate = t.Object(
  {
    confidenceScore: t.Optional(t.Number()),
    reasoning: t.Optional(t.String()),
    status: t.Optional(
      t.Union(
        [t.Literal("PENDING"), t.Literal("APPROVED"), t.Literal("REJECTED")],
        { additionalProperties: false },
      ),
    ),
  },
  { additionalProperties: false },
);

export const AnalysisRelationsInputCreate = t.Object(
  {
    task: t.Object(
      {
        connect: t.Object(
          {
            id: t.String({ additionalProperties: false }),
          },
          { additionalProperties: false },
        ),
      },
      { additionalProperties: false },
    ),
    pullRequest: t.Object(
      {
        connect: t.Object(
          {
            id: t.String({ additionalProperties: false }),
          },
          { additionalProperties: false },
        ),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
);

export const AnalysisRelationsInputUpdate = t.Partial(
  t.Object(
    {
      task: t.Object(
        {
          connect: t.Object(
            {
              id: t.String({ additionalProperties: false }),
            },
            { additionalProperties: false },
          ),
        },
        { additionalProperties: false },
      ),
      pullRequest: t.Object(
        {
          connect: t.Object(
            {
              id: t.String({ additionalProperties: false }),
            },
            { additionalProperties: false },
          ),
        },
        { additionalProperties: false },
      ),
    },
    { additionalProperties: false },
  ),
);

export const AnalysisWhere = t.Partial(
  t.Recursive(
    (Self) =>
      t.Object(
        {
          AND: t.Union([Self, t.Array(Self, { additionalProperties: false })]),
          NOT: t.Union([Self, t.Array(Self, { additionalProperties: false })]),
          OR: t.Array(Self, { additionalProperties: false }),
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
    { $id: "Analysis" },
  ),
);

export const AnalysisWhereUnique = t.Recursive(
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
        ),
      ],
      { additionalProperties: false },
    ),
  { $id: "Analysis" },
);

export const AnalysisSelect = t.Partial(
  t.Object(
    {
      id: t.Boolean(),
      taskId: t.Boolean(),
      pullRequestId: t.Boolean(),
      confidenceScore: t.Boolean(),
      reasoning: t.Boolean(),
      status: t.Boolean(),
      createdAt: t.Boolean(),
      task: t.Boolean(),
      pullRequest: t.Boolean(),
      _count: t.Boolean(),
    },
    { additionalProperties: false },
  ),
);

export const AnalysisInclude = t.Partial(
  t.Object(
    {
      status: t.Boolean(),
      task: t.Boolean(),
      pullRequest: t.Boolean(),
      _count: t.Boolean(),
    },
    { additionalProperties: false },
  ),
);

export const AnalysisOrderBy = t.Partial(
  t.Object(
    {
      id: t.Union([t.Literal("asc"), t.Literal("desc")], {
        additionalProperties: false,
      }),
      taskId: t.Union([t.Literal("asc"), t.Literal("desc")], {
        additionalProperties: false,
      }),
      pullRequestId: t.Union([t.Literal("asc"), t.Literal("desc")], {
        additionalProperties: false,
      }),
      confidenceScore: t.Union([t.Literal("asc"), t.Literal("desc")], {
        additionalProperties: false,
      }),
      reasoning: t.Union([t.Literal("asc"), t.Literal("desc")], {
        additionalProperties: false,
      }),
      createdAt: t.Union([t.Literal("asc"), t.Literal("desc")], {
        additionalProperties: false,
      }),
    },
    { additionalProperties: false },
  ),
);

export const Analysis = t.Composite([AnalysisPlain, AnalysisRelations], {
  additionalProperties: false,
});

export const AnalysisInputCreate = t.Composite(
  [AnalysisPlainInputCreate, AnalysisRelationsInputCreate],
  { additionalProperties: false },
);

export const AnalysisInputUpdate = t.Composite(
  [AnalysisPlainInputUpdate, AnalysisRelationsInputUpdate],
  { additionalProperties: false },
);
