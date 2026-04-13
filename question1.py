def can_travel_to(game_matrix, from_row, from_column, to_row, to_column):
    rows = len(game_matrix)
    cols = len(game_matrix[0])

    # bounds check must come first — Python negative indexing would
    # silently read wrong cells without this
    if to_row < 0 or to_row >= rows or to_column < 0 or to_column >= cols:
        return False

    # destination must be water
    if not game_matrix[to_row][to_column]:
        return False

    # express move as delta to match against valid patterns
    dr = to_row - from_row
    dc = to_column - from_column

    # single step moves — destination already confirmed water above
    if (dr, dc) in [(-1, 0), (1, 0), (0, -1), (0, 1)]:
        return True

    # 2-step right — intermediate cell must also be water
    if (dr, dc) == (0, 2):
        intermediate_col = from_column + 1
        return game_matrix[from_row][intermediate_col]

    # destination doesn't match any valid movement pattern
    return False