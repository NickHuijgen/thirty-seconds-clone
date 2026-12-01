// A rough length of a game, shown under the target score. Not measured: an estimate from how a turn goes.
// A turn takes about a minute all in (the 30-second turn, handing the phone on, ticking the words),
// and a team scores about 2.5 of the 5 words. Every team plays until one reaches the target, so the
// length grows with the number of teams as well as with the score.
export const MINUTES_PER_TURN = 1;
export const POINTS_PER_TURN = 2.5;

export function gameMinutes(maxScore: number, teams: number): number {
    return Math.max(teams, 2) * (maxScore / POINTS_PER_TURN) * MINUTES_PER_TURN;
}

// "ongeveer 20 minuten", "ongeveer 1 uur en 20 minuten": rounded to 5 minutes, or 10 from an hour up
export function describeDuration(minutes: number): string {
    const step = minutes < 60 ? 5 : 10;
    const rounded = Math.max(step, Math.round(minutes / step) * step);
    const hours = Math.floor(rounded / 60);
    const rest = rounded % 60;

    if (hours === 0) {
        return `ongeveer ${rest} minuten`;
    }

    return rest === 0 ? `ongeveer ${hours} uur` : `ongeveer ${hours} uur en ${rest} minuten`;
}
