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
