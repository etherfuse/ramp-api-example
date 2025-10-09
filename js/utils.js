export const onClick = (querySelector, callback) => {
    const element = document.querySelector(querySelector);
    element.addEventListener('click', callback);
}