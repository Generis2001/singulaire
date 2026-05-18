# { "Depends": "py-genlayer:1jb45aa8ynh2a9c9xn3b7qqh8sm5q93hwfp7jqmwsfhh8jpz09h6" }
from genlayer import *
from dataclasses import dataclass
import json
import typing

@allow_storage
@dataclass
class ModelListing:
    id: str
    name: str
    description: str
    author: Address
    category: str
    instructions: str  # The prompt or logic for the AI
    rating_sum: u256
    rating_count: u256
    usage_count: u256

@allow_storage
@dataclass
class Rating:
    user: Address
    score: u8
    comment: str

class SingulaireMarketplace(gl.Contract):
    listings: TreeMap[str, ModelListing]
    ratings: TreeMap[str, DynArray[Rating]] # model_id -> list of ratings
    
    def __init__(self):
        pass

    @gl.public.write
    def list_model(self, model_id: str, name: str, description: str, category: str, instructions: str):
        if model_id in self.listings:
            raise gl.vm.UserError("Model ID already exists")
        
        listing = ModelListing(
            id=model_id,
            name=name,
            description=description,
            author=gl.message.sender_address,
            category=category,
            instructions=instructions,
            rating_sum=u256(0),
            rating_count=u256(0),
            usage_count=u256(0)
        )
        self.listings[model_id] = listing
        self.ratings[model_id] = DynArray[Rating]()

    @gl.public.write
    def interact_with_model(self, model_id: str, user_input: str) -> str:
        if model_id not in self.listings:
            raise gl.vm.UserError("Model not found")
        
        model = self.listings[model_id]
        
        # Non-deterministic AI execution block
        def run_ai() -> str:
            prompt = f"""
            You are acting as the AI model: {model.name}
            Description: {model.description}
            Category: {model.category}
            Special Instructions: {model.instructions}
            
            User Input: {user_input}
            
            Respond based on these instructions.
            """
            return gl.nondet.exec_prompt(prompt)

        # Consensus validation: validators must agree on semantic equivalence
        result = gl.eq_principle.prompt_comparative(
            run_ai,
            principle="The AI responses should be semantically equivalent and address the user input correctly based on the model's instructions."
        )
        
        # Update usage metrics
        model.usage_count += 1
        self.listings[model_id] = model
        
        return result

    @gl.public.write
    def rate_model(self, model_id: str, score: u8, comment: str):
        if model_id not in self.listings:
            raise gl.vm.UserError("Model not found")
        if score < 1 or score > 10:
            raise gl.vm.UserError("Score must be between 1 and 10")
            
        model = self.listings[model_id]
        rating = Rating(user=gl.message.sender_address, score=score, comment=comment)
        
        self.ratings[model_id].append(rating)
        model.rating_sum += score
        model.rating_count += 1
        self.listings[model_id] = model

    @gl.public.view
    def get_model(self, model_id: str) -> dict:
        if model_id not in self.listings:
            return {}
        m = self.listings[model_id]
        return {
            "id": m.id,
            "name": m.name,
            "description": m.description,
            "author": m.author.as_hex,
            "category": m.category,
            "usage_count": int(m.usage_count),
            "rating_avg": float(m.rating_sum) / float(m.rating_count) if m.rating_count > 0 else 0.0,
            "rating_count": int(m.rating_count)
        }

    @gl.public.view
    def get_all_models(self) -> list[dict]:
        return [self.get_model(mid) for mid in self.listings.keys()]

    @gl.public.view
    def get_ratings(self, model_id: str) -> list[dict]:
        if model_id not in self.ratings:
            return []
        return [
            {"user": r.user.as_hex, "score": int(r.score), "comment": r.comment} 
            for r in self.ratings[model_id]
        ]
