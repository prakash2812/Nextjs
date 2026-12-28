import { comments } from '../data';

export const GET = async (
    _request: Request,
    { params }: { params: Promise<{ commentId: string }> },
) => {
    const { commentId } = await params;
    const getById = comments?.filter(
        (comment) => comment.id === Number(commentId),
    );
    return Response.json(getById);
};

export const PATCH = async (
    request: Request,
    { params }: { params: Promise<{ commentId: string }> },
) => {
    const { commentId } = await params;
    const body = await request.json();
    const getById = comments?.findIndex(
        (comment) => comment.id === Number(commentId),
    );
    comments[getById].text = body.text;
    return Response.json(comments[getById]);
};

export const DELETE = async (
    _request: Request,
    { params }: { params: Promise<{ commentId: string }> },
) => {
    const { commentId } = await params;
    const getById = comments?.findIndex(
        (comment) => comment.id === Number(commentId),
    );
    const deletedComment = comments[getById];
    comments.splice(getById, 1);
    return Response.json(deletedComment);
};
