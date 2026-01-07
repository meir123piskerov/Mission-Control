class Mission {
  num = 0;
  constructor(title, zone, priority, status, team, stages, createdAt) {
    this.id = this.#getId;
    this.title = title;
    this.zone = zone;
    this.priority = priority;
    this.status = status;
    this.team = team;
    this.stages = stages;
    this.createdAt = createdAt;
  }
  #getId(num) {
    num += 1;
    return num;
  }
}
