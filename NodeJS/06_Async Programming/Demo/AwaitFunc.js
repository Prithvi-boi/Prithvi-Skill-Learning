
const start = Date.now()

function task1() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(`Task 1 completed ${Date.now() - start}ms`);
        }, 2000);
    });
}

function task2() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(`Task 2 completed ${Date.now() - start}ms`);
        }, 3000);
    });
}

async function main() {
    const result2 = await task2();
    console.log(result2);

    const result1 = await task1();
    console.log(result1);

}

main();
