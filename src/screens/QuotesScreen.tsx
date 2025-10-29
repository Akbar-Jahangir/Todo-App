import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View, ActivityIndicator } from "react-native";
import { Header } from "../components/Header";
import { Button } from "../components/Button";

const QuotesScreen = ({ navigation }: any) => {
  const [quote, setQuote] = useState<string>("");
  const [author, setAuthor] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);

  // Fetch quote on component mount
  useEffect(() => {
    fetchQuote();
  }, []);

  const fetchQuote = async () => {
    try {
      setLoading(true);
      const response = await fetch("https://zenquotes.io/api/today");
      const data = await response.json();

      if (Array.isArray(data) && data.length > 0) {
        setQuote(data[0].q);
        setAuthor(data[0].a);
      } else {
        setQuote("Stay positive, work hard, and make it happen!");
        setAuthor("Unknown");
      }
    } catch (error) {
      console.error("Error fetching quote:", error);
      setQuote("Failed to fetch quote. Please try again later.");
      setAuthor("");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Header title="Welcome to Quotes Screen!"/>
      
      <View style={styles.btnContainer}>
        <Button
          label="Go To HomeScreen"
          onPress={() => navigation.navigate("HomeScreen")}
          color="#007BFF"
        />
      </View>

      <View style={styles.quoteContainer}>
        {loading ? (
          <ActivityIndicator size="large" color="#007BFF" />
        ) : (
          <>
            <Text style={styles.quoteText}>"{quote}"</Text>
            <Text style={styles.authorText}>— {author}</Text>
            <Button
              label="Refresh Quote"
              onPress={fetchQuote}
              color="#4CAF50"
            />
          </>
        )}
      </View>
    </View>
  );
};

export default QuotesScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#F8F9FA",
  },
  btnContainer: {
    marginVertical: 20,
    alignItems: "center",
  },
  quoteContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  quoteText: {
    fontSize: 30,
    fontStyle: "italic",
    color: "#333",
    textAlign: "center",
    marginBottom: 16,
  },
  authorText: {
    fontSize: 18,
    color: "#555",
    textAlign: "center",
    marginBottom: 20,
  },
});
