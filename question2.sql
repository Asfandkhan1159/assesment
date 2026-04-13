CREATE PROCEDURE findLatestVersion(IN questionId INTEGER)
BEGIN
    -- walk the version chain using recursive CTE
    -- simpler than a loop since it avoids slow rounds


    -- edge case: non-existent questionId returns empty result set
    -- edge case: questionId already at latest returns itself
    -- warning: circular References in data would cause infinite recursion
    WITH RECURSIVE chain AS (

        -- anchor member: start with the given questionId
        SELECT id, name, childId
        FROM questions
        WHERE id = questionId

        UNION ALL

        --  foollow childId forward until no match (childId = NULL)
        -- UNIon aLL not UNION  may share names, deduplication would break the chain
        SELECT q.id, q.name, q.childId
        FROM questions q
        INNER JOIN chain c ON q.id = c.childId

    )
    -- the version with no child to be latest!
    SELECT id, name
    FROM chain
    WHERE childId IS NULL;
END