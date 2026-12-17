export const mockProperties = [
    { id: 1, title: 'Уютная студия в центре города', description: 'Светлая студия со всеми удобствами, мебелью и панорамным видом на проспект.', pricePerNight: 2500, location: 'г. Барнаул, пр. Ленина, д. 10', src: 'kvar1.jpg', type: 'Студия' },
    { id: 2, title: 'Современная двухкомнатная квартира', description: 'Рядом с вокзалом. Полностью меблирована, установлены Wi-Fi и кондиционер.', pricePerNight: 4000, location: 'г. Барнаул, ул. Молодежная, д. 34', src: 'kvar2.jpg', type: 'Квартира' },
    { id: 3, title: 'Загородный дом с баней', description: 'Отличное место для отдыха на выходных в кругу семьи или компании друзей.', pricePerNight: 8500, location: 'пригород Барнаула, пос. Власиха', src: 'kvar3.jpg', type: 'Дом' }
];

export const getPropertiesMock = () => {
    return new Promise((resolve) => {
    setTimeout(() => {
        resolve(mockProperties);
    }, 1500);
    });
};