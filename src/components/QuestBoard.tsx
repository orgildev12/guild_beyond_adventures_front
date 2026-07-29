import HomeQuestCard from "./HomeQuestCard";
import questCardImage1 from "../assets/QuestCardImage1.png";

const quests = [
    {
        title: "Hiking in Central Mongolia and the Gobi Desert",
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur euismod lorem nunc, id interdum erat luctus non. Fusce faucibus auctor porta. Vestibulum eleifend commodo tellus. Nulla et neque eu magna rhoncus auctor. Proin enim nibh, vestibulum nec tincidunt consectetur, scelerisque id arcu. ",
        image: questCardImage1,
    },
    {
        title: "Hiking in Central Mongolia and the Gobi Desert",
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur euismod lorem nunc, id interdum erat luctus non. Fusce faucibus auctor porta. Vestibulum eleifend commodo tellus. Nulla et neque eu magna rhoncus auctor. Proin enim nibh, vestibulum nec tincidunt consectetur, scelerisque id arcu. ",
        image: questCardImage1,
    },
    {
        title: "Hiking in Central Mongolia and the Gobi Desert",
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur euismod lorem nunc, id interdum erat luctus non. Fusce faucibus auctor porta. Vestibulum eleifend commodo tellus. Nulla et neque eu magna rhoncus auctor. Proin enim nibh, vestibulum nec tincidunt consectetur, scelerisque id arcu. ",
        image: questCardImage1,
    },
]

const QuestBoard = () => {
    return (
        <section>
            {quests.map((quest, index) => (
                <HomeQuestCard
                    key={index}
                    title={quest.title}
                    description={quest.description}
                    image={quest.image}
                />
            ))}
        </section>
    )
}

export default QuestBoard;