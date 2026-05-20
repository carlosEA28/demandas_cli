import { t } from "elysia";

import { __transformDate__ } from "./__transformDate__";

import { __nullable__ } from "./__nullable__";

export const PullRequestPlain = t.Object(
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
);

export const PullRequestRelations = t.Object(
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

export const PullRequestPlainInputCreate = t.Object(
  {
    repoOwner: t.String(),
    repoName: t.String(),
    title: t.String(),
    body: t.String(),
    state: t.Union(
      [t.Literal("OPEN"), t.Literal("CLOSED"), t.Literal("MERGED")],
      { additionalProperties: false },
    ),
    mergedAt: t.Optional(__nullable__(t.Date())),
  },
  { additionalProperties: false },
);

export const PullRequestPlainInputUpdate = t.Object(
  {
    repoOwner: t.Optional(t.String()),
    repoName: t.Optional(t.String()),
    title: t.Optional(t.String()),
    body: t.Optional(t.String()),
    state: t.Optional(
      t.Union([t.Literal("OPEN"), t.Literal("CLOSED"), t.Literal("MERGED")], {
        additionalProperties: false,
      }),
    ),
    mergedAt: t.Optional(__nullable__(t.Date())),
  },
  { additionalProperties: false },
);

export const PullRequestRelationsInputCreate = t.Object(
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

export const PullRequestRelationsInputUpdate = t.Partial(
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

export const PullRequestWhere = t.Partial(
  t.Recursive(
    (Self) =>
      t.Object(
        {
          AND: t.Union([Self, t.Array(Self, { additionalProperties: false })]),
          NOT: t.Union([Self, t.Array(Self, { additionalProperties: false })]),
          OR: t.Array(Self, { additionalProperties: false }),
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
          mergedAt: t.Date(),
        },
        { additionalProperties: false },
      ),
    { $id: "PullRequest" },
  ),
);

export const PullRequestWhereUnique = t.Recursive(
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
              githubPullRequestId: t.Integer(),
              repoOwner: t.String(),
              repoName: t.String(),
              title: t.String(),
              body: t.String(),
              state: t.Union(
                [t.Literal("OPEN"), t.Literal("CLOSED"), t.Literal("MERGED")],
                { additionalProperties: false },
              ),
              mergedAt: t.Date(),
            },
            { additionalProperties: false },
          ),
        ),
      ],
      { additionalProperties: false },
    ),
  { $id: "PullRequest" },
);

export const PullRequestSelect = t.Partial(
  t.Object(
    {
      id: t.Boolean(),
      githubPullRequestId: t.Boolean(),
      repoOwner: t.Boolean(),
      repoName: t.Boolean(),
      title: t.Boolean(),
      body: t.Boolean(),
      state: t.Boolean(),
      mergedAt: t.Boolean(),
      analyses: t.Boolean(),
      _count: t.Boolean(),
    },
    { additionalProperties: false },
  ),
);

export const PullRequestInclude = t.Partial(
  t.Object(
    { state: t.Boolean(), analyses: t.Boolean(), _count: t.Boolean() },
    { additionalProperties: false },
  ),
);

export const PullRequestOrderBy = t.Partial(
  t.Object(
    {
      id: t.Union([t.Literal("asc"), t.Literal("desc")], {
        additionalProperties: false,
      }),
      githubPullRequestId: t.Union([t.Literal("asc"), t.Literal("desc")], {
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
      body: t.Union([t.Literal("asc"), t.Literal("desc")], {
        additionalProperties: false,
      }),
      mergedAt: t.Union([t.Literal("asc"), t.Literal("desc")], {
        additionalProperties: false,
      }),
    },
    { additionalProperties: false },
  ),
);

export const PullRequest = t.Composite(
  [PullRequestPlain, PullRequestRelations],
  { additionalProperties: false },
);

export const PullRequestInputCreate = t.Composite(
  [PullRequestPlainInputCreate, PullRequestRelationsInputCreate],
  { additionalProperties: false },
);

export const PullRequestInputUpdate = t.Composite(
  [PullRequestPlainInputUpdate, PullRequestRelationsInputUpdate],
  { additionalProperties: false },
);
