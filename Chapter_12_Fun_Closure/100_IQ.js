function createCounter() {
    let count = 0;

    return {
        increment: function () {
            count++;
        },

        reset: function () {
            count = 0;
        },

        getCount: function () {
            return count;
        }
    };
}

const counter = createCounter();

counter.increment();
counter.increment();

console.log(counter.getCount());

counter.reset();

console.log(counter.getCount());