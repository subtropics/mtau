export function binarySearchClosestLTE(
    list: any[],
    key: (element: any) => number,
    value: number,
) {
    // had chatgpt give counterexample and provide a minor fix
    let searchLeft = 0;
    let searchRight = list.length - 1;

    while (searchLeft <= searchRight) {
        let target = Math.floor((searchRight + searchLeft) / 2);

        let k = key(list[target]);

        if (k <= value) {
            searchLeft = target + 1;
        } else if (k > value) {
            searchRight = target - 1;
        }
    }

    return searchRight;
}
