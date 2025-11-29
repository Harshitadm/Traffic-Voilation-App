import React, { Component } from "react";
import { Text, View } from "react-native";
import { Button } from "react-native-elements";
import RadioButton from "radio-buttons-react-native";
import { withGlobalContext } from "../Context";
import Styles from "./Styles";
import CustomScrollView from "../Common/CustomScrollView";
import Card from "../Common/Card";
import Questions from "./Questions";
import Colors from "../Common/Colors";

const OPTIONS = [
  { label: "Yes", accessibilityLabel: "Yes", value: true },
  { label: "No", accessibilityLabel: "No", value: false },
];

class Questionnaire extends Component {
  constructor(props) {
    super(props);
    this.state = {
      questions: Questions,
    };
  }

  componentDidMount() {
    this.initializeQuestions();
    this.setNavigationTitle();
  }

  handleQuestionSelection = (id, value) => {
    let { questions } = this.state;
    questions = questions.map((question) => ({
      ...question,
      selected: id === question.id ? value : question.selected,
    }));
    this.setState({ questions });
  };

  initializeQuestions = () => {
    let { questions } = this.state;
    questions = questions.map((question) => ({
      ...question,
      selected: false,
    }));
    this.setState({ questions });
  };

  setNavigationTitle = () => {
    const { navigation } = this.props;
    navigation.closeDrawer();
  };

  handleNavigation = (screen) => {
    const { navigation } = this.props;
    // setCurrentScreen(EMERGENCY, () => {
    //   navigation.navigate(screen);
    // });
  };

  render() {
    const { questions } = this.state;
    return (
      <CustomScrollView>
        <Card>
          <Text style={Styles.cardTitle}>About the questionnaire</Text>
          <Text style={Styles.cardText}>
            This questionnaire is one of the quickest and easiest ways to
            determine whether you are experiencing symptoms of a mental health
            condition. Mental health conditions, such as depression or anxiety,
            are real, common and treatable. Remember, recovery is possible.
          </Text>
        </Card>
        {questions.map((question) => (
          <Card key={question.id}>
            <Text style={Styles.cardText}>{question.question}</Text>
            <View>
              <RadioButton
                activeColor={Colors.BLUE}
                box={false}
                circleSize={10}
                data={OPTIONS}
                selectedBtn={(option) =>
                  this.handleQuestionSelection(question.id, option.value)
                }
                textStyle={{ fontSize: 13 }}
              />
            </View>
          </Card>
        ))}
        <Button buttonStyle={Styles.submitButton} title="SUBMIT" />
      </CustomScrollView>
    );
  }
}

export default withGlobalContext(Questionnaire);
